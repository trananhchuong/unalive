<script lang="ts">
    import type { Snippet } from "svelte";
    import type { TimeLeft } from "../../utils";
    import { calculateTimeLeft, getLifePercentageLived } from "../../utils";
    import Form from "../Form.svelte";
    import Portal from "../Portal.svelte";

    interface Props {
        headache: Snippet<[{
            data: TimeLeft;
            birthDate: string;
            name: string;
            percentage: string;
            lifeExpectancy: number;
            handleToggleModal: () => void;
            resetData: () => void;
        }]>;
    }

    const { headache }: Props = $props();

    let showModal = $state<boolean>(false);
    function handleToggleModal(): void {
        showModal = !showModal;
    }

    const defaultBD: string = "1997-12-20";
    const defaultLE: number = 80;
    let birthDate = $state<string>(defaultBD);
    let lifeExpectancy = $state<number>(defaultLE);
    let name = $state<string>("Chapter");
    let data = $state<TimeLeft>(calculateTimeLeft(defaultBD, defaultLE));

    let percentage = $derived<string>(
        getLifePercentageLived(birthDate, lifeExpectancy),
    );

    function handleUpdateData(n: string, b: string, e: string | number): void {
        if (!n || !b || !e) {
            return;
        }

        // save to local storage
        localStorage.setItem(
            "formData",
            JSON.stringify({
                name: n,
                birthDate: b,
                lifeExpectancy: e,
            }),
        );

        name = n;
        birthDate = b;
        lifeExpectancy = typeof e === 'string' ? parseInt(e) : e;
        data = calculateTimeLeft(b, typeof e === 'string' ? parseInt(e) : e);
        showModal = false;
    }

    function resetData(): void {
        name = "Chapter";
        birthDate = defaultBD;
        lifeExpectancy = defaultLE;
        data = calculateTimeLeft(defaultBD, defaultLE);
        localStorage.clear();
    }

    $effect(() => {
        const interval: number = setInterval(() => {
            data = calculateTimeLeft(birthDate, lifeExpectancy);
        }, 1000);
        return () => clearInterval(interval);
    });

    $effect(() => {
        if (!localStorage) {
            // exits function if no localstorage db available
            return;
        }

        //if we get here, we have confirmed we have a databasse
        const storedData = localStorage.getItem("formData");
        if (storedData) {
            // that means that we found some data under the key formData
            const {
                name: n,
                birthDate: b,
                lifeExpectancy: e,
            }: { name: string; birthDate: string; lifeExpectancy: string | number } = JSON.parse(storedData);
            name = n;
            birthDate = b;
            lifeExpectancy = typeof e === 'string' ? parseInt(e) : e;
            data = calculateTimeLeft(b, typeof e === 'string' ? parseInt(e) : e);
        }
    });
</script>

{#if showModal}
    <Portal handleCloseModal={handleToggleModal}>
        {#snippet form()}
            <Form {handleUpdateData} handleCloseModal={handleToggleModal} />
        {/snippet}
    </Portal>
{/if}

<header>
    <h1 class="text-medium text-gradient">Unalive</h1>
</header>

<main>
    <!-- here is where the children will go -->
    {@render headache({
        data,
        birthDate,
        name,
        percentage,
        lifeExpectancy,
        handleToggleModal,
        resetData,
    })}
</main>
<footer>
    <small>Created by</small>
    <a target="_blank" href="https://github.com/trananhchuong">
        <img
            src="https://media.licdn.com/dms/image/v2/D5603AQEZjh8faHjC7w/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1697116890551?e=1764806400&v=beta&t=aNKbFVGYL2Yz8Tpxec7EJbtkZiXZOmzYmzb-EDzu6uw"
            alt="pfp"
        />
        <p>@chapter</p>
        <i class="fa-brands fa-linkedin-in"></i>
    </a>
    <small>Inspired by</small>
    <a target="_blank" href="https://www.smoljames.com">https://www.smoljames.com</a>
</footer>

<style></style>
